declare global {
  interface Window {
    naver: typeof naver
  }
  namespace naver {
    namespace maps {
      // ========== 기본 클래스 ==========

      class Map {
        constructor(element: HTMLElement | string, options?: MapOptions)
        setCenter(center: LatLng | Coord): void
        getCenter(): LatLng
        setZoom(zoom: number, effect?: boolean): void
        getZoom(): number
        destroy(): void
        setOptions(options: MapOptions): void
        panTo(center: LatLng, transition: any): void
      }

      class LatLng {
        constructor(lat: number, lng: number)
        lat(): number
        lng(): number
      }

      class Coord {
        constructor(y: number, x: number)
        y: number
        x: number
      }

      class Point {
        constructor(x: number, y: number)
        x: number
        y: number
      }

      class Size {
        constructor(width: number, height: number)
        width: number
        height: number
      }

      // ========== 마커 ==========

      class Marker {
        constructor(options: MarkerOptions)
        setMap(map: Map | null): void
        getPosition(): LatLng
        getTitle(): String
        setPosition(position: LatLng | Coord): void
        setIcon(icon: string | ImageIcon | SymbolIcon | HtmlIcon): void
        setTitle(title: string): void
        setVisible(visible: boolean): void
        setZIndex(zIndex: number): void
        setClickable(clickable: boolean): void
        setDraggable(draggable: boolean): void
      }

      // ========== 오버레이 ==========

      class InfoWindow {
        constructor(options: InfoWindowOptions)
        open(map: Map, anchor?: Marker | LatLng): void
        close(): void
        setContent(content: string | HTMLElement): void
        getContent(): string | HTMLElement
        setPosition(position: LatLng): void
        setMap(map: Map | null): void
      }

      class Polyline {
        constructor(options: PolylineOptions)
        setMap(map: Map | null): void
        getPath(): LatLng[]
        setPath(path: Array<LatLng | Coord>): void
        setOptions(options: PolylineOptions): void
      }

      class Polygon {
        constructor(options: PolygonOptions)
        setMap(map: Map | null): void
        getPaths(): LatLng[][]
        setPaths(paths: Array<Array<LatLng | Coord>>): void
      }
      class MapEventListener {}
      class Circle {
        constructor(options: CircleOptions)
        setMap(map: Map | null): void
        setCenter(center: LatLng | Coord): void
        setRadius(radius: number): void
      }

      // ========== 지도 타입 ==========

      class MapTypeRegistry {
        constructor(mapTypes?: { [key: string]: any })
        set(name: string, mapType: any): void
        get(name: string): any
      }

      class NaverStyleMapTypeOptions {
        static getVectorMap(): any
        static getSatelliteMap(): any
        static getHybridMap(): any
        static getTerrainMap(): any
      }

      // ========== 이벤트 ==========

      namespace Event {
        function addListener(
          target: any,
          eventName: string,
          listener: (...args: any[]) => void
        ): any

        function removeListener(listener: any): void

        function clearListeners(target: any, eventName?: string): void

        function trigger(target: any, eventName: string, ...args: any[]): void

        function once(target: any, eventName: string, listener: (...args: any[]) => void): void

        function forward(source: any, sourceEvent: string, target: any, targetEvent: string): void
      }

      // ========== 상수/Enum ==========

      enum Position {
        TOP_LEFT = 1,
        TOP_CENTER = 2,
        TOP_RIGHT = 3,
        LEFT_CENTER = 4,
        CENTER = 5,
        RIGHT_CENTER = 6,
        BOTTOM_LEFT = 7,
        BOTTOM_CENTER = 8,
        BOTTOM_RIGHT = 9,
        LEFT_TOP = 10,
        RIGHT_TOP = 11,
        LEFT_BOTTOM = 12,
        RIGHT_BOTTOM = 13,
      }

      // ========== 인터페이스 ==========

      interface MapOptions {
        center?: LatLng | Coord
        zoom?: number
        minZoom?: number
        maxZoom?: number
        draggable?: boolean
        scrollWheel?: boolean
        disableKineticPan?: boolean
        tileTransition?: boolean
        tileSpare?: number
        mapTypes?: MapTypeRegistry | any
        mapTypeId?: string
        mapDataControl?: boolean
        scaleControl?: boolean
        scaleControlOptions?: ControlOptions
        logoControl?: boolean
        logoControlOptions?: LogoControlOptions
        zoomControl?: boolean
        zoomControlOptions?: ZoomControlOptions
        mapTypeControl?: boolean
        mapTypeControlOptions?: MapTypeControlOptions
        disableDoubleClickZoom?: boolean
        disableDoubleTapZoom?: boolean
        disableTwoFingerTapZoom?: boolean
        background?: string
      }

      interface ControlOptions {
        position?: Position
      }

      interface LogoControlOptions extends ControlOptions {}

      interface ZoomControlOptions extends ControlOptions {
        style?: number
        legendDisabled?: boolean
      }

      interface MapTypeControlOptions extends ControlOptions {
        mapTypeIds?: string[]
      }

      interface MarkerOptions {
        position: LatLng | Coord
        map?: Map | null
        icon?: string | ImageIcon | SymbolIcon | HtmlIcon | any
        title?: string
        clickable?: boolean
        draggable?: boolean
        visible?: boolean
        zIndex?: number
        cursor?: string
        animation?: number
      }

      interface ImageIcon {
        url: string
        size?: Size
        scaledSize?: Size
        origin?: Point
        anchor?: Point
      }

      interface SymbolIcon {
        path: string | number
        style?: string
        radius?: number
        fillColor?: string
        fillOpacity?: number
        strokeColor?: string
        strokeWeight?: number
        strokeOpacity?: number
        strokeStyle?: string
        anchor?: Point
      }

      interface HtmlIcon {
        content: string | HTMLElement
        size?: Size
        anchor?: Point | string
      }

      interface InfoWindowOptions {
        content?: string | HTMLElement
        position?: LatLng | Coord
        map?: Map
        maxWidth?: number
        backgroundColor?: string
        borderColor?: string
        borderWidth?: number
        anchorSize?: Size
        anchorSkew?: boolean
        anchorColor?: string
        pixelOffset?: Point
        disableAnchor?: boolean
        disableAutoPan?: boolean
      }

      interface PolylineOptions {
        map?: Map | null
        path?: Array<LatLng | Coord>
        strokeColor?: string
        strokeWeight?: number
        strokeOpacity?: number
        strokeStyle?: string
        strokeLineCap?: string
        strokeLineJoin?: string
        clickable?: boolean
        visible?: boolean
        zIndex?: number
      }

      interface PolygonOptions extends PolylineOptions {
        paths?: Array<Array<LatLng | Coord>>
        fillColor?: string
        fillOpacity?: number
      }

      interface CircleOptions {
        map?: Map | null
        center?: LatLng | Coord
        radius?: number
        strokeColor?: string
        strokeWeight?: number
        strokeOpacity?: number
        strokeStyle?: string
        fillColor?: string
        fillOpacity?: number
        clickable?: boolean
        visible?: boolean
        zIndex?: number
      }
    }
  }
}

export {}
