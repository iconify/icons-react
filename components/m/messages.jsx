import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/c/cxjm_ez1z.css';
import '../../css/c/ckuzj2b0c.css';
import '../../css/z/z2i1g07ko.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVG50V4dckS" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="cxjm_ez1z"/></mask></defs><g mask="url(#SVG50V4dckS)"><path class="ckuzj2b0c"/></g><path class="z2i1g07ko"/></g>`,
		"fallback": "kubai-line:messages",
	});
}

export default Component;
