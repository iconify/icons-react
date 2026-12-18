import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qqs1zo_ox.css';
import '../../css/x/xt9bjevin.css';
import '../../css/a/a1ftk8bon.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="qqs1zo_ox"/><path class="xt9bjevin"/><path class="a1ftk8bon"/></g>`,
		"fallback": "nodo:tissue-box",
	});
}

export default Component;
