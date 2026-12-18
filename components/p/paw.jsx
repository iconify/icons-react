import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/x6-f_sb4f.css';
import '../../css/v/vf163sbzq.css';
import '../../css/p/pzi0aubeu.css';
import '../../css/q/qdpuffbcl.css';
import '../../css/m/m1v3fu2vp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="x6-f_sb4f"/><path class="vf163sbzq"/><path class="pzi0aubeu"/><path class="qdpuffbcl"/><path class="m1v3fu2vp"/></g>`,
		"fallback": "kubai-line:paw",
	});
}

export default Component;
