import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jztz8tj6i.css';
import '../../css/h/htg-eebfn.css';
import '../../css/t/t-yt4pjxg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="jztz8tj6i"/><circle class="htg-eebfn"/><path class="t-yt4pjxg"/></g>`,
		"fallback": "nodo:mountain-biking",
	});
}

export default Component;
