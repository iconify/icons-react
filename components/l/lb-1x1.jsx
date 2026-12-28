import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nv9qcacyl.css';
import '../../css/k/kz9m5wmxh.css';
import '../../css/s/s9eyf99pd.css';
import '../../css/u/upv6tnb-n.css';
import '../../css/b/b17eq_d9x.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nv9qcacyl"><path class="kz9m5wmxh"/><path class="s9eyf99pd"/></g><path class="upv6tnb-n"/><path transform="matrix(.9386 0 0 1.04022 -96.6 -3.5)" class="b17eq_d9x"/>`,
		"fallback": "flag:lb-1x1",
	});
}

export default Component;
