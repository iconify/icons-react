import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/y/yasgt_box.css';
import '../../css/t/t_ridacar.css';
import '../../css/x/xma6fgbup.css';
import '../../css/v/v5w9ihprx.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGnYaqUxrZ" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="yasgt_box"/></mask></defs><g mask="url(#SVGnYaqUxrZ)" transform="translate(-.664 -.664)scale(1.083)"><path class="t_ridacar"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="xma6fgbup"/><path transform="translate(-.664 -.664)scale(1.083)" class="v5w9ihprx"/></g>`,
		"fallback": "kubai-duotone:plug",
	});
}

export default Component;
