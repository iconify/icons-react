import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i1e_9ab9h.css';
import '../../css/l/ltkxbub7s.css';
import '../../css/r/rwi4dnecq.css';
import '../../css/x/xhe-20y9k.css';
import '../../css/h/hs3oa0bxc.css';
import '../../css/g/gfn_nac2s.css';
import '../../css/u/u-pl_cc9h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i1e_9ab9h wm-shadow"/><path class="ltkxbub7s wm-k"/><path class="rwi4dnecq wm-k"/><path class="wm-k xhe-20y9k"/><path class="hs3oa0bxc wm-k"/><path class="gfn_nac2s wm-shine"/><path class="u-pl_cc9h wm-a"/>`,
		"fallback": "withicons-pastel:scan-qr-code",
	});
}

export default Component;
