import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j83r48upu.css';
import '../../css/v/vun16ac6w.css';
import '../../css/b/b0odb3zmn.css';
import '../../css/i/i0qdowbuj.css';
import '../../css/q/qdq8ndbui.css';
import '../../css/t/t2h7czwdq.css';
import '../../css/w/wxcwee5ys.css';
import '../../css/e/eb00grb6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j83r48upu wm-shadow"/><path class="vun16ac6w wm-k"/><path class="b0odb3zmn wm-k"/><path class="i0qdowbuj wm-k"/><path class="qdq8ndbui wm-k"/><path class="t2h7czwdq wm-k"/><path class="wm-shine wxcwee5ys"/><path class="eb00grb6w wm-a"/>`,
		"fallback": "withicons-pastel:wallet-minimal",
	});
}

export default Component;
