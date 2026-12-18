import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/p/p6sp6pbia.css';
import '../../css/p/pz7lnjc0a.css';
import '../../css/d/dea_cpblh.css';
import '../../css/q/qeaqf7bsz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGkdvDadNC" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="p6sp6pbia"/></mask></defs><g mask="url(#SVGkdvDadNC)"><path class="pz7lnjc0a"/></g><path class="dea_cpblh"/><path class="qeaqf7bsz"/></g>`,
		"fallback": "kubai-line:sticky-notes",
	});
}

export default Component;
