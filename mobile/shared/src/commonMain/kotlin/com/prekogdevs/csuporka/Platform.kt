package com.prekogdevs.csuporka

interface Platform {
    val name: String
}

expect fun getPlatform(): Platform
