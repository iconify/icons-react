import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/n/nfovz7bcj.css';
import '../../css/c/cz_vf-b5a.css';
import '../../css/v/v6gsgybls.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVG4cLVzcXH" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/></mask></defs><g mask="url(#SVG4cLVzcXH)"><path class="nfovz7bcj"/></g><g mask="url(#SVG4cLVzcXH)"><path class="cz_vf-b5a"/></g><g mask="url(#SVG4cLVzcXH)"><path class="v6gsgybls"/></g></g>`,
		"fallback": "kubai-line:scan-eye",
	});
}

export default Component;
