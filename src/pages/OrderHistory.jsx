export function OrderHistory() {
    return (
        <main className="mx-auto flex w-full max-w-[1250px] flex-col gap-14 px-4 py-10 md:px-5">
            <div>
                <h1>My Orders</h1>
                <p>View and track your previous orders</p>
            </div>
            <section>
                <h2>Order History</h2>
                <div id="orders-list">
                </div>
            </section>

            <section>
                <div id="empty-orders">
                    <h2>No Orders Yet</h2>
                    <p>You haven't placed any orders yet.</p>
                    <a href="/shop">Start Shopping</a>
                </div>
            </section>
        </main>
    );
}
