# Wireshark and TShark – TCP Packet Analysis

## Wireshark and TShark

These tools are used to capture, track and analyze the packets that we send over a network.

### TShark command

```bash
tshark -i lo -f "tcp port 5000"
```

Here, we are using TShark to continuously monitor the traffic on a specific port.

- `-i` (interface) `lo`: This is the loopback interface. Here, we are using our own machine for both the client and server, so we use `lo` (loopback).
- `-f`: This means capture filter.
- `tcp port 5000`: Apply a filter to capture TCP traffic where the source or destination port is 5000. A single computer can have multiple TCP connections, with different ports used by different applications.

### Captured packets

```text
TCP~ tshark -i lo -f "tcp port 5000"

Capturing on 'Loopback: lo'
    1 0.000000000    127.0.0.1 → 127.0.0.1    TCP 74 58294 → 5000 [SYN] Seq=0 Win=65495 Len=0 MSS=65495 SACK_PERM TSval=2297307877 TSecr=0 WS=1024
    2 0.000029459    127.0.0.1 → 127.0.0.1    TCP 74 5000 → 58294 [SYN, ACK] Seq=0 Ack=1 Win=65483 Len=0 MSS=65495 SACK_PERM TSval=2295911165 TSecr=2297307877 WS=1024
    3 0.000053488    127.0.0.1 → 127.0.0.1    TCP 66 58294 → 5000 [ACK] Seq=1 Ack=1 Win=65536 Len=0 TSval=2297307877 TSecr=2295911165
    4 0.004084514    127.0.0.1 → 127.0.0.1    TCP 84 58294 → 5000 [PSH, ACK] Seq=1 Ack=1 Win=65536 Len=18 TSval=2297307881 TSecr=2295911165
    5 0.004104953    127.0.0.1 → 127.0.0.1    TCP 66 5000 → 58294 [ACK] Seq=1 Ack=19 Win=65536 Len=0 TSval=2295911169 TSecr=2297307881
    6 0.005036499    127.0.0.1 → 127.0.0.1    TCP 84 5000 → 58294 [PSH, ACK] Seq=1 Ack=19 Win=65536 Len=18 TSval=2295911170 TSecr=2297307881
    7 0.005054284    127.0.0.1 → 127.0.0.1    TCP 66 58294 → 5000 [ACK] Seq=19 Ack=19 Win=65536 Len=0 TSval=2297307882 TSecr=2295911170
    8 0.007795498    127.0.0.1 → 127.0.0.1    TCP 66 58294 → 5000 [FIN, ACK] Seq=19 Ack=19 Win=65536 Len=0 TSval=2297307885 TSecr=2295911170
    9 0.010180781    127.0.0.1 → 127.0.0.1    TCP 66 5000 → 58294 [FIN, ACK] Seq=19 Ack=20 Win=65536 Len=0 TSval=2295911175 TSecr=2297307885
   10 0.010225636    127.0.0.1 → 127.0.0.1    TCP 66 58294 → 5000 [ACK] Seq=20 Ack=20 Win=65536 Len=0 TSval=2297307887 TSecr=2295911175
^C10 packets captured
```

## Understanding the captured packets

### Packet sizes

Here, we can see three different packet sizes:

| Size   | Breakdown                                        | Explanation                                                                             |
| ------ | ------------------------------------------------ | --------------------------------------------------------------------------------------- |
| TCP 66 | 54-byte base + 12 bytes of TCP timestamp options | Empty control packets such as ACK and FIN, ACK.                                         |
| TCP 74 | 54-byte base + 20 bytes of TCP handshake options | Initial connection setup packets (SYN and SYN, ACK) that negotiate connection settings. |
| TCP 84 | 66-byte packet + 18 bytes of actual data         | Data transfer packets (PSH, ACK) carrying an 18-byte message.                           |

The base size here includes the 14-byte Ethernet header, 20-byte IPv4 header and 20-byte TCP header. The additional bytes are TCP options and application data.

### Three-way handshake

Here, we can see:

`127.0.0.1 → 127.0.0.1`

This means both the client and server are using the same IP address, which is the loopback IP address. Both are running on our own machine.

**1. Client sends SYN**

```text
TCP 74 58294 → 5000 [SYN] Seq=0
```

Here, `58294` is the client port, which is dynamically assigned and can change. `5000` is the server port.

`[SYN]` means Synchronize. The client is trying to establish a TCP connection with the server.

**2. Server sends SYN, ACK**

```text
TCP 74 5000 → 58294 [SYN, ACK] Seq=0 Ack=1
```

Here, the server is responding with its own `[SYN]` and also sending `[ACK]` to acknowledge the client's previous request.

**3. Client sends ACK**

```text
TCP 66 58294 → 5000 [ACK] Len=0
```

Now the client sends `[ACK]` to acknowledge the server's SYN.

This completes the three-way handshake. We can see `Len=0` because we are not sending any application data in these handshake packets.

### Data transfer

**4. Client sends data**

```text
TCP 84 58294 → 5000 [PSH, ACK] Seq=1 Ack=1 Len=18
```

Now the client sends data, and `Len=18` means it is carrying 18 bytes.

`[PSH]` is the Push flag, which indicates that the receiving TCP should make the data available to the application without waiting for more data to accumulate.

`[ACK]` acknowledges previously received data from the server.

**5. Server sends ACK**

```text
TCP 66 5000 → 58294 [ACK] Seq=1 Ack=19
```

Now the server sends `[ACK]`, confirming that it has received the client's previously sent data.

`Ack=19` means the server has received the 18 bytes starting from sequence number 1. Now it expects the next byte to start from sequence number 19.

**6. Server sends data**

```text
TCP 84 5000 → 58294 [PSH, ACK] Seq=1 Ack=19 Len=18
```

Now the server sends its response, which also contains 18 bytes of data.

**7. Client sends ACK**

```text
TCP 66 58294 → 5000 [ACK] Seq=19 Ack=19
```

Now the client acknowledges that it has received the server's data.

### Connection termination

**8. Client sends FIN, ACK**

```text
TCP 66 58294 → 5000 [FIN, ACK] Seq=19 Ack=19
```

Now the client sends `[FIN]`, which means it will not send any more data. However, it can still receive data from the server. This is called a half-close.

It also sends `[ACK]` to acknowledge previously received data.

**9. Server sends FIN, ACK**

```text
TCP 66 5000 → 58294 [FIN, ACK] Seq=19 Ack=20
```

Now the server acknowledges the client's FIN and also sends its own FIN to indicate that it will not send any more data.

**10. Client sends ACK**

```text
TCP 66 58294 → 5000 [ACK] Seq=20 Ack=20
```

Now the client acknowledges the server's FIN.

This completes the connection termination in our capture.

Unlike the three-way connection establishment, this is called the TCP connection termination handshake. Here, the server combined its ACK and FIN into one packet, so we observed three packets instead of four.

## What I learned

1. TCP uses a three-way handshake to establish a connection.
2. The client uses an ephemeral port, while the server listens on a specific port.
3. TCP uses sequence numbers and acknowledgements to provide reliable and ordered data delivery.
4. TCP can retransmit data when packets are lost.
5. TCP uses FIN to gracefully terminate a connection.
6. A TCP connection is bidirectional, and one side can close its sending direction while still receiving data (half-close).
