def rank_vendors(vendors):

    return sorted(
        vendors,
        key=lambda v: (v.rating * 10) - v.delivery_days - (v.price / 1000),
        reverse=True
    )