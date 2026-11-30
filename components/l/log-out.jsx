import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/n/n0hb0ux8i.css';
import '../../css/n/n6gya6cfn.css';
import '../../css/s/s-d1vc5id.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGChNWudyi" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="n0hb0ux8i"/></mask></defs><g mask="url(#SVGChNWudyi)" transform="translate(-.664 -.664)scale(1.083)"><path class="n6gya6cfn"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="s-d1vc5id"/></g>`,
		"fallback": "kubai-duotone:log-out",
	});
}

export default Component;
