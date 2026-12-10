import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/d/dz1qxlsnp.css';
import '../../css/j/jof01kbue.css';
import '../../css/v/vshcd6beq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGgEvzbd3d" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="dz1qxlsnp"/></mask></defs><g mask="url(#SVGgEvzbd3d)"><path class="jof01kbue"/></g><path class="vshcd6beq"/></g>`,
		"fallback": "kubai-line:lipstick",
	});
}

export default Component;
