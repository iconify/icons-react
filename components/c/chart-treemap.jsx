import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ykumliwdy.css';
import '../../css/k/k6ojw0b3k.css';
import '../../css/f/f55z_jdft.css';
import '../../css/s/s8zygmb6r.css';
import '../../css/v/vlrqudbzm.css';
import '../../css/m/mxit97eps.css';
import '../../css/l/lio3jo1op.css';
import '../../css/j/j_rdtec2k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wm-shadow ykumliwdy"/><path class="k6ojw0b3k wm-k"/><path class="f55z_jdft wm-k"/><path class="s8zygmb6r wm-k"/><path class="vlrqudbzm wm-k"/><path class="mxit97eps wm-shine"/><path class="lio3jo1op wm-k"/><path class="j_rdtec2k wm-a"/>`,
		"fallback": "withicons-plush:chart-treemap",
	});
}

export default Component;
