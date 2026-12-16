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
		"content": `<style>.v_zl6o9bd {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24.8 19.06L23.997 2.5m2.923 17.44l7.764-3.652M28.94 23.2l16.56.803M28.06 26.92l5.288 6.423M24.8 28.94l-.803 16.56M21.08 28.06l-6.423 5.288M19.06 24.8L2.5 23.997m17.44-2.917l-5.302-6.436m.002-.004l6.438 5.301M24 2.5l-.803 16.56m4.863 2.02l6.629-4.788M28.94 24.8l15.87-.836M26.92 28.06l6.423 5.288M26.92 28.06l1.135-1.135M23.2 28.94l.803 16.56M19.94 26.92l-5.288 6.423M19.06 23.2l-16.56.803m6.151-2.163a15.5 15.5 0 0 1 13.19-13.19M39.35 21.84A15.5 15.5 0 0 0 26.16 8.65M8.651 26.16a15.5 15.5 0 0 0 13.19 13.19M39.35 26.16a15.5 15.5 0 0 1-13.19 13.19");
}
</style><path class="v_zl6o9bd"/>`,
		"fallback": "arcticons:pulsarr",
	});
}

export default Component;
