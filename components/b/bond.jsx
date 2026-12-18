import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dojni1e9r.css';
import '../../css/x/xdon__krj.css';
import '../../css/i/i5ah86btu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="dojni1e9r"/><line x1="2.5" x2="21.5" y1="14.5" y2="14.5"/><line x1="8.75" x2="8.75" y1="14.5" y2="20.5"/><line x1="15.25" x2="15.25" y1="14.5" y2="20.5"/><line x1="9" x2="15" y1="11.5" y2="6.5"/><circle class="xdon__krj"/><circle class="i5ah86btu"/></g>`,
		"fallback": "nodo:bond",
	});
}

export default Component;
