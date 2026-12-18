import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sfuyqj3rc.css';
import '../../css/f/fgjgyd9ou.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="sfuyqj3rc"/><line x1="7" x2="7" y1="9" y2="12.5"/><circle class="fgjgyd9ou"/><line x1="10.5" x2="17.5" y1="10" y2="10"/><line x1="10.5" x2="15" y1="14" y2="14"/></g>`,
		"fallback": "nodo:callout",
	});
}

export default Component;
