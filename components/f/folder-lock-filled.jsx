import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pqwy-rsqo.css';
import '../../css/q/qt-nenwwr.css';
import '../../css/r/rp-kxr_2f.css';
import '../../css/e/e5ui2keut.css';
import '../../css/g/gp22g1bhv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="pqwy-rsqo"/><path class="qt-nenwwr"/><path class="rp-kxr_2f"/><path class="e5ui2keut"/><path class="gp22g1bhv"/></g>`,
		"fallback": "kineticons:folder-lock-filled",
	});
}

export default Component;
