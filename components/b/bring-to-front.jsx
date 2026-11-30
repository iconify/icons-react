import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/a/akey3r6gv.css';
import '../../css/m/m5fbok6pf.css';
import '../../css/k/kykcxwb2s.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGAzDQcebq" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="akey3r6gv"/></mask></defs><g mask="url(#SVGAzDQcebq)" transform="translate(-.664 -.664)scale(1.083)"><path class="m5fbok6pf"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="kykcxwb2s"/></g>`,
		"fallback": "kubai-duotone:bring-to-front",
	});
}

export default Component;
