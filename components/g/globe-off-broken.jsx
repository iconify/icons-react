import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.a4xeoebrw {
  d: path("M5.9365 13.5C5.3409 12.4704 5 11.275 5 9.99999C5 8.57849 5.4237 7.25589 6.1518 6.15179");
}

.afin8jbns {
  d: path("M15.8482 15.8482C14.7441 16.5763 13.4215 17 12 17C10.725 17 9.5296 16.6591 8.5 16.0635");
}

.ayo73pbzj {
  d: path("M2 2L22 22");
}

.c5arsvbvj {
  d: path("M12.5225 9.067C12.5306 8.9374 12.562 8.8029 12.6256 8.667C13.083 7.689 13.9826 7.4262 14.6955 6.8951C15.0116 6.6595 15.3 6.411 15.4272 6.2108C15.7307 5.7332 16.0342 4.8426 15.9976 4.2529");
}

.ek8qykb_o {
  d: path("M14 22H12");
}

.f7j7nx6ts {
  d: path("M18.8196 11.5869C18.5974 12.2358 18.1394 13.0602 16.6963 13.2405");
}

.foxwb8bio {
  d: path("M7.83105 4.3759C8.99555 3.5114 10.4379 3 11.9996 3C15.8656 3 18.9996 6.134 18.9996 10C18.9996 11.5617 18.4882 13.004 17.6237 14.1685");
}

.fturdxdfk {
  d: path("M9.10938 9.1095C9.40988 10.0131 10.0476 10.7096 10.9283 10.9284");
}

.gi703nbrf {
  d: path("M4 16.5623C5.8884 18.6722 8.6326 20 11.687 20C14.0249 20 16.1811 19.2221 17.9109 17.9109");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.kk05o5b_l {
  d: path("M12 22V20");
}

.mxg0kkt8i {
  d: path("M19.6709 16.2154C20.2217 15.5426 20.6892 14.7989 21.0575 14");
}

.pxx4wlekv {
  d: path("M13.8827 13.8827C13.64 14.0462 13.4309 14.2538 13.291 14.5174C12.8053 15.4326 13.0283 16.4182 13.2382 16.891");
}

.y9e3xd5yl {
  d: path("M18.5625 2C20.6724 3.8884 22.0002 6.6326 22.0002 9.687");
}

.zhgqgje4f {
  d: path("M12 22H10");
}
</style><g class="hntgybcog"><path class="gi703nbrf"/><path class="mxg0kkt8i"/><path class="y9e3xd5yl"/><path class="kk05o5b_l"/><path class="zhgqgje4f"/><path class="ek8qykb_o"/><path class="a4xeoebrw"/><path class="foxwb8bio"/><path class="afin8jbns"/><path class="fturdxdfk"/><path class="c5arsvbvj"/><path class="f7j7nx6ts"/><path class="pxx4wlekv"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:globe-off-broken",
	});
}

export default Component;
