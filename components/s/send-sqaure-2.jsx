import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/s/s1cow5emb.css';
import '../../css/t/tu5tj9cab.css';
import '../../css/p/pjw5klbkg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><path class="s1cow5emb"/><path class="tu5tj9cab"/><path class="pjw5klbkg"/></g>`,
		"fallback": "fmicon:send-sqaure-2",
	});
}

export default Component;
