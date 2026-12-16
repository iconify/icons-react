import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.cum-8ibbo {
  fill: var(--svg-color--e0d400, #e0d400);
}

.dpyuqjnli {
  fill: var(--svg-color--000, #000);
  d: path("M24.69 23.34v-4.88L30 15.8v4.87Zm.37-4.65v4.05l4.57-2.3v-4.05Z");
}

.ehef7fbkz {
  fill: var(--svg-color--952781, #952781);
}

.gfa9nbtsg {
  d: path("m10.7 10.8l5.5 2.8l4.88-2.54l-5.3-2.68z");
}

.gj27kfbbw {
  fill: var(--svg-color--000, #000);
  d: path("M16.19 18.6v-4.87l5.3-2.67v4.87Zm.37-4.65V18l4.57-2.31v-4.05Z");
}

.h8pfs-b7t {
  fill: var(--svg-color--000, #000);
  d: path("m16.19 13.79l-5.9-3l5.5-2.61l5.71 2.88Zm-5.07-2.99l5.07 2.57l4.49-2.3l-4.9-2.48Z");
}

.p__qqxbil {
  fill: var(--svg-color--000, #000);
  d: path("m24.7 23.35l-5.93-3.12v-4.7l5.93 2.93Zm-5.56-3.34l5.19 2.73v-4.05l-5.19-2.57Z");
}

.pbq0rsy9c {
  d: path("M24.9 18.6v4.44l4.9-2.5v-4.45z");
}

.pxj-h3x9l {
  d: path("m19.2 15.55l5.5 2.8l4.88-2.54l-5.2-2.46z");
}

.t50c6zp8b {
  fill: var(--svg-color--6483c0, #6483c0);
}

.tf8070brd {
  fill: var(--svg-color--d87b30, #d87b30);
}

.twwgiab_x {
  fill: var(--svg-color--000, #000);
  d: path("m16.2 18.61l-5.93-3.12V10.8l5.93 2.92Zm-5.56-3.34L15.83 18v-4.05l-5.19-2.56Z");
}

.v5gz9jt_h {
  fill: var(--svg-color--000, #000);
  d: path("m24.7 18.54l-5.93-3.01l5.6-2.39L30 15.8Zm-5.06-2.98l5.05 2.56l4.47-2.3l-4.8-2.27Z");
}

.yj32jtb4a {
  d: path("M16.37 13.84v4.5l4.94-2.5v-4.5z");
}

.zfifteboy {
  d: path("m10.46 11.1l5.55 2.7v4.5l-5.55-2.9z");
}

.zfsoybtpd {
  d: path("m18.96 15.8l5.55 2.8v4.44l-5.55-2.92z");
}
</style><g class="t50c6zp8b"><g id="SVGVINf3b2r"><path class="zfifteboy"/><path class="twwgiab_x"/><path class="yj32jtb4a"/><path class="gj27kfbbw"/><path class="gfa9nbtsg"/><path class="h8pfs-b7t"/></g></g><g class="ehef7fbkz"><g id="SVGyUKZgloV"><path class="zfsoybtpd"/><path class="p__qqxbil"/><path class="pbq0rsy9c"/><path class="dpyuqjnli"/><path class="pxj-h3x9l"/><path class="v5gz9jt_h"/></g></g><use x="-16.77" y="-.33" href="#SVGyUKZgloV" class="tf8070brd"/><use x=".42" y="5.2" href="#SVGVINf3b2r" class="cum-8ibbo"/>`,
		"fallback": "vscode-icons:file-type-vba",
	});
}

export default Component;
