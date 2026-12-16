import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/u/uns1mcc0b.css';
import '../../css/c/c37rvmbtu.css';
import '../../css/m/mcxbl8b_y.css';
import '../../css/b/bk6y85-vc.css';
import '../../css/j/jvoi23wbq.css';
import '../../css/k/kyx7fcm3b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="uns1mcc0b"/><path class="c37rvmbtu wm-k"/><path class="mcxbl8b_y wm-s"/><path class="bk6y85-vc wm-k"/><path class="jvoi23wbq wm-a"/><path class="kyx7fcm3b wm-s"/></g>`,
		"fallback": "withicons:tickets-plane-sketch",
	});
}

export default Component;
