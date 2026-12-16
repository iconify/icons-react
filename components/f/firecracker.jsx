import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vq3li5b7t.css';
import '../../css/c/c3w5sb5ax.css';
import '../../css/m/mrlhe95xq.css';
import '../../css/e/eqcrn6w1m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vq3li5b7t wm-k"/><path class="c3w5sb5ax wm-k"/><path class="mrlhe95xq wm-a"/><path class="eqcrn6w1m wm-a"/>`,
		"fallback": "withicons-bauhaus:firecracker",
	});
}

export default Component;
