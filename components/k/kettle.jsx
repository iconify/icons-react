import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/q/q3_hzub9j.css';
import '../../css/d/dlia4e0sf.css';
import '../../css/t/t9sembbxw.css';
import '../../css/j/ja890ti9b.css';
import '../../css/g/gihh2abdv.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGuJtoTb4d" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="q3_hzub9j"/></mask><mask id="SVGSPkP8cPE" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="dlia4e0sf"/></mask></defs><g mask="url(#SVGSPkP8cPE)"><g mask="url(#SVGuJtoTb4d)"><path class="t9sembbxw"/></g></g><path class="ja890ti9b"/><path class="gihh2abdv"/></g>`,
		"fallback": "kubai-duotone:kettle",
	});
}

export default Component;
