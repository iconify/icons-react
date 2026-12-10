import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/erzf03bmv.css';
import '../../css/s/smjdh7ewc.css';
import '../../css/n/ns1zk6mqd.css';
import '../../css/u/ug1dfgcfn.css';
import '../../css/c/c1h9arb5q.css';
import '../../css/w/wsjkj1bfq.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="erzf03bmv"/><path class="smjdh7ewc"/><path class="ns1zk6mqd"/><path class="ug1dfgcfn"/><path class="c1h9arb5q"/><path class="wsjkj1bfq"/>`,
		"fallback": "flag:ss-1x1",
	});
}

export default Component;
