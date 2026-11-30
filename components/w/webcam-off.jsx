import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/e/ejn9qlgxo.css';
import '../../css/l/le2016bne.css';
import '../../css/p/prklvpb0f.css';
import '../../css/m/mjb81oj6f.css';
import '../../css/h/hrdw01c7m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGbuugcexr" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="ejn9qlgxo"/></mask></defs><g mask="url(#SVGbuugcexr)"><path class="le2016bne"/></g><g mask="url(#SVGbuugcexr)"><path class="prklvpb0f"/></g><g mask="url(#SVGbuugcexr)"><path class="mjb81oj6f"/></g><path class="hrdw01c7m"/></g>`,
		"fallback": "kubai-line:webcam-off",
	});
}

export default Component;
