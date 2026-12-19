import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ew4tzqbaj.css';
import '../../css/z/zobcg4b9d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ew4tzqbaj"/><path class="zobcg4b9d"/></g>`,
		"fallback": "fmicon:verify-broken",
	});
}

export default Component;
