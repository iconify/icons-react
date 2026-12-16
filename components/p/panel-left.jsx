import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v7bqkzbxe.css';
import '../../css/r/rbemx88pk.css';
import '../../css/d/dibvtvled.css';
import '../../css/o/or3xxn0if.css';
import '../../css/k/kh2ox2bdh.css';
import '../../css/c/c_p-fdb0p.css';
import '../../css/n/nl9da6pgv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="v7bqkzbxe wm-k"/><path class="rbemx88pk wm-k"/><path class="dibvtvled wm-k"/><path class="or3xxn0if wm-a"/><path class="kh2ox2bdh wm-a"/><path class="c_p-fdb0p wm-a"/><path class="nl9da6pgv wm-shine"/></g>`,
		"fallback": "withicons-anime:panel-left",
	});
}

export default Component;
