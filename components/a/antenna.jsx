import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/d/dpo4nac8d.css';
import '../../css/x/xov83sleq.css';
import '../../css/a/ahyf5mb1h.css';
import '../../css/i/i3x96ywfz.css';
import '../../css/q/q-byo0cch.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVG58ay7b4n" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="dpo4nac8d"/></mask><mask id="SVGaFMPlcXa" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="xov83sleq"/></mask></defs><g mask="url(#SVGaFMPlcXa)" transform="translate(-.664 -.664)scale(1.083)"><g mask="url(#SVG58ay7b4n)"><path class="ahyf5mb1h"/></g></g><g mask="url(#SVGaFMPlcXa)" transform="translate(-.664 -.664)scale(1.083)"><g mask="url(#SVG58ay7b4n)"><path class="i3x96ywfz"/></g></g><path transform="translate(-.664 -.664)scale(1.083)" class="q-byo0cch"/></g>`,
		"fallback": "kubai-duotone:antenna",
	});
}

export default Component;
