import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.a1vay5brw {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M27.365 16.223c3.538-.736 11.026-1.215 13.965 0m-13.893 1.872c4.078-.833 9.297-1.013 13.75-.252m-12.058-7.559l-.18 3.672c3.371-.43 6.815-.11 10.114-.144c.617-.007 1.657-.103 1.656-.828c-.002-.99-.14-2.015.216-2.916");
}

.f_qowz-8y {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M42.05 30.404c-.169 2.628.162 5.178-.36 7.145c-2.123-.663-4.679-.596-6.766.198m2.016-6.983v6.19m2.96-6.19v6.19m-2.745-4.246h2.448m-2.448 2.096h2.448");
}

.g6ibrzbbb {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M27.761 35.731c4.235 3.032 7.309 4.854 14.217 4.751m-15.872-7.846l3.707-1.188l2.807.288m-5.363-1.62c1.338-.403 3.506-.462 4.931-.324m-5.363-1.512a22.3 22.3 0 0 1 5.975-.287m1.044.216c2.58-.918 6.464-.747 8.818-.144m-4.282-.36v2.447m-3.456.756a10.18 10.18 0 0 1 6.802.036m-6.982-.144c-.024 4.199-.498 6.16.072 7.235");
}

.jg3l4abyh {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M27.437 20.002c4.083-.445 8.579-.695 13.354-.432c1.229-1.456-.16-2.181.935-3.887");
}

.lj4qyue7w {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M7.821 15.503c3.223-1.811 5.204.596 6.263 4.175m5.435-10.545c-3.684 5.078-2.712 11.006 3.851 11.59M8.181 11.148c2.676-1.202 6.79-1.32 10.294-.72m9.286-1.475c2.56-.137 4.942-.901 7.235-2.52m-.252.288l1.943 1.224l-2.303 1.62l-.108 9.933c-.035 3.172 5.112 2.807 8.278 2.016M27.33 20.182v-4.175");
}

.lsc6vwb6t {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M29.273 10.608c3.408-.627 7.825-.68 11.302-.252m-11.446 2.052c3.514-.801 7.244-.315 11.446-.432M10.773 26.882c-.21 5.126.003 11.183-1.222 14.685c1.193-.752 2.744-1.111 4.581-1.094");
}

.pjpfvw5cw {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M5.338 36.739c4.907-1.684 12.01-1.465 16.844-.612M10.52 37.315c-.897.825-2.054 1.465-3.527 1.907m11.014-2.375c-1.43.776-2.643 1.266-3.995 1.656m1.872-.54c1.968 1.389 4.145 2.364 6.298 3.383M7.947 27.273c.129.606-.044 1.039-.117 1.683c1.975-.315 3.572-.246 5.48-.1c.313-.48.358-1.14.342-1.637m-7.244 3.926c2.486-.5 5.315-.538 7.915-.28m-7.042 3.606c0-.072.09-1.421.09-1.421c2.198-.416 4.388-.485 6.371-.216c-.003.483-.06.873-.018 1.26m2.52-6.389c.424.471.579 1.11.36 3.203m4.171-3.593c-.108 1.393-.085 2.392-.127 3.588c-.068 1.925-.213 2.534-3.996 2.163M30.1 26.697c-.115 3.88.52 7.684-3.778 9.574m3.275-2.699l1.8.863m.683-.18c-1.722 2.54-3.976 5.678-6.334 5.903");
}

.x8rw9lb5q {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M13.436 7.117c-.363 5.074-2.342 13.196-7.558 13.461");
}
</style><path class="x8rw9lb5q"/><path class="lj4qyue7w"/><path class="jg3l4abyh"/><path class="a1vay5brw"/><path class="lsc6vwb6t"/><path class="pjpfvw5cw"/><path class="g6ibrzbbb"/><path class="f_qowz-8y"/>`,
		"fallback": "arcticons:marugame-seimen",
	});
}

export default Component;
