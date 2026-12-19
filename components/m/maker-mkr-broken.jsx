import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zbyer0bvj.css';
import '../../css/h/hjnc-s38a.css';
import '../../css/u/uvukslrpe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zbyer0bvj"/><path class="hjnc-s38a"/><path class="uvukslrpe"/></g>`,
		"fallback": "fmicon:maker-mkr-broken",
	});
}

export default Component;
