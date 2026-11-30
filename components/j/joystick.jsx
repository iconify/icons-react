import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/w/w7-o9ffxn.css';
import '../../css/l/loc_eh61b.css';
import '../../css/z/z1vxem0bi.css';
import '../../css/z/zsk7zjbfr.css';
import '../../css/t/tt9vog-8p.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGihTEZc8v" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="w7-o9ffxn"/></mask><mask id="SVGO5EFmerK" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="loc_eh61b"/></mask></defs><g mask="url(#SVGO5EFmerK)"><g mask="url(#SVGihTEZc8v)"><path class="z1vxem0bi"/></g></g><g mask="url(#SVGO5EFmerK)"><g mask="url(#SVGihTEZc8v)"><path class="zsk7zjbfr"/></g></g><path class="tt9vog-8p"/></g>`,
		"fallback": "kubai-duotone:joystick",
	});
}

export default Component;
