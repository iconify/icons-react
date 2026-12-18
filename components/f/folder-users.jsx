import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wrfkiabvu.css';
import '../../css/j/jp6rybboe.css';
import '../../css/r/riucvdbbk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wrfkiabvu"/><circle class="jp6rybboe"/><path class="riucvdbbk"/></g>`,
		"fallback": "nodo:folder-users",
	});
}

export default Component;
