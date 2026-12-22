import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/p/pci-uga7i.css';
import '../../css/c/clks38bqo.css';
import '../../css/k/kmsxw3bap.css';
import '../../css/q/qaktv-bvf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="pci-uga7i"/><path class="clks38bqo"/><path class="kmsxw3bap"/><path class="qaktv-bvf"/></g>`,
		"fallback": "matita:package-open",
	});
}

export default Component;
