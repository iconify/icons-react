import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/u/uubwd9byn.css';
import '../../css/a/afkandban.css';
import '../../css/n/nyvznab9x.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVG3lnxjb4Z" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="uubwd9byn"/></mask></defs><g mask="url(#SVG3lnxjb4Z)" transform="translate(-.664 -.664)scale(1.083)"><path class="afkandban"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="nyvznab9x"/></g>`,
		"fallback": "kubai-duotone:log-out",
	});
}

export default Component;
