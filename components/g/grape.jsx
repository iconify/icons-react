import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/w/w9rkhebuc.css';
import '../../css/u/u40f3fd6m.css';
import '../../css/o/om6vdbb4c.css';
import '../../css/m/m8sqorv8z.css';
import '../../css/p/pn7ub8beq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="w9rkhebuc"/><path class="u40f3fd6m wm-shine"/><path class="om6vdbb4c wm-k"/><path class="m8sqorv8z wm-a"/><path class="pn7ub8beq wm-deco"/></g>`,
		"fallback": "withicons-kawaii:grape",
	});
}

export default Component;
