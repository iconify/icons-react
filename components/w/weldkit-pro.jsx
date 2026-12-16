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
		"content": `<style>.kizzseb1w {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M16.755 5.434c-.163.144-.187.67-.37.78c-3.643 2.382-5.336 6.01-6.256 10.134l-1.118.464c-.092 3.072-.19 6.136-.107 9.514l.536.333l.904 9.027c2.702 2.839 5.874 5.325 9.074 7.79l9.147.024c3.233-2.56 6.406-5.138 9.015-7.885l1.01-9.087l.435-.204c.2-3.281.07-6.398-.084-9.503l-1.085-.43c-.777-5-3.278-7.932-6.282-10.26c-.226-.14-.182-.552-.32-.781q-7.854-1.74-14.498.084");
}

.m9ko01b6m {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m11.013 20.01l5.28-.618c5.083-.077 10.165-.075 15.248.072l5.447.309l.06 6.387c-.505 1.775-.847 3.56-1.988 5.294c-1.274 1.916-3.215 3.443-4.994 5.065l-12.241-.02c-1.862-1.601-3.675-3.218-4.963-4.997c-1.057-1.76-1.565-3.588-1.909-5.438zM31.266 5.367c-.071 3.555-.174 7.11-.118 10.664M16.734 5.468c.123 3.383.146 6.833 0 10.395M28.66 43.497l.087-1.854l1.371-5.122m-12.236-.016l1.38 5.117l.247 1.846");
}

.w66nvcbpg {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M33.298 21.014c.044 3.305-.305 7.283-.63 8.595c-.282 1.134-1.06 1.909-1.641 2.663M13.818 24.61l1.64-2.472h18.724");
}

.wzqedhixh {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.786 30.034c1.506 4.373 6.1 7.818 9.386 11.586h9.496c3.477-3.585 7.258-6.555 9.546-11.634");
}
</style><path class="kizzseb1w"/><path class="m9ko01b6m"/><path class="wzqedhixh"/><path class="w66nvcbpg"/>`,
		"fallback": "arcticons:weldkit-pro",
	});
}

export default Component;
