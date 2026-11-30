import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dr74ekjhw.css';
import '../../css/i/iljvx6brg.css';
import '../../css/w/wzvuqzbvm.css';
import '../../css/x/xkj791b4i.css';
import '../../css/q/qd6xkri5d.css';
import '../../css/w/wdtdou8nj.css';
import '../../css/c/cuu67xb2g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="dr74ekjhw"/><path class="iljvx6brg"/><path class="wzvuqzbvm"/><path class="xkj791b4i"/><path class="qd6xkri5d"/><path class="wdtdou8nj"/><path class="cuu67xb2g"/></g>`,
		"fallback": "kineticons:test-tubes-duotone",
	});
}

export default Component;
