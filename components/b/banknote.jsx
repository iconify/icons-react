import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kdh5ezb-a.css';
import '../../css/o/ons53cb4g.css';
import '../../css/e/ez-0vibuq.css';
import '../../css/h/hzts-rb0q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="kdh5ezb-a"/><circle class="ons53cb4g"/><circle class="ez-0vibuq"/><circle class="hzts-rb0q"/></g>`,
		"fallback": "nodo:banknote",
	});
}

export default Component;
