import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e31z4xn0h.css';
import '../../css/e/e7wxk9hox.css';
import '../../css/w/w62k90utt.css';
import '../../css/e/ecsah4b4i.css';
import '../../css/b/b2zwcybmi.css';
import '../../css/g/gzgtffbhf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="e31z4xn0h"/><path class="e7wxk9hox"/><path class="w62k90utt"/><path class="ecsah4b4i"/><path class="b2zwcybmi"/><path class="gzgtffbhf"/></g>`,
		"fallback": "fmicon:wallet-add-2-bulk",
	});
}

export default Component;
