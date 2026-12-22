import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/x/xr2451bak.css';
import '../../css/y/yht3qzbqx.css';
import '../../css/b/bhyyg-iry.css';
import '../../css/b/bou38w-ku.css';
import '../../css/h/h4bfgdb6x.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGHb2Qmeea" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="xr2451bak"/></mask><mask id="SVGUfTrDdPr" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="yht3qzbqx"/></mask></defs><g mask="url(#SVGUfTrDdPr)"><g mask="url(#SVGHb2Qmeea)"><path class="bhyyg-iry"/></g></g><path class="bou38w-ku"/><path class="h4bfgdb6x"/></g>`,
		"fallback": "kubai-duotone:cloud-alert",
	});
}

export default Component;
