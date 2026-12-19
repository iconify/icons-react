import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y9iyilb9a.css';
import '../../css/w/wyypubb4z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y9iyilb9a"/><path class="wyypubb4z"/></g>`,
		"fallback": "fmicon:home-broken",
	});
}

export default Component;
