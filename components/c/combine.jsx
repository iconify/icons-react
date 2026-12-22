import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/t8k80ha8a.css';
import '../../css/c/cz8az0bqs.css';
import '../../css/k/k8p3e8bed.css';
import '../../css/x/xmfcjwk8m.css';
import '../../css/b/bnmbzhbeh.css';
import '../../css/x/xhg4ajxak.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="t8k80ha8a"/><path class="cz8az0bqs"/><path class="k8p3e8bed"/><path class="xmfcjwk8m"/><path class="bnmbzhbeh"/><path class="xhg4ajxak"/></g>`,
		"fallback": "matita:combine",
	});
}

export default Component;
