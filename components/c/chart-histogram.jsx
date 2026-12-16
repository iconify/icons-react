import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l5ik0hq5a.css';
import '../../css/p/pppeto2rb.css';
import '../../css/e/ea-3k44_t.css';
import '../../css/a/aor49cx5r.css';
import '../../css/x/xgxjeubgq.css';
import '../../css/q/q230259kj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l5ik0hq5a wm-k"/><path class="pppeto2rb wm-k"/><path class="ea-3k44_t wm-k"/><path class="aor49cx5r wm-k"/><path class="wm-k xgxjeubgq"/><path class="q230259kj wm-k"/>`,
		"fallback": "withicons-bauhaus:chart-histogram",
	});
}

export default Component;
