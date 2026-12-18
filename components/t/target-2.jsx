import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/b/b48fyvy8a.css';
import '../../css/s/sehn8509q.css';
import '../../css/y/yzrheacwd.css';
import '../../css/y/ynexqfe3j.css';
import '../../css/e/e7kqm1vhh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="b48fyvy8a"/><path class="sehn8509q"/><path class="yzrheacwd"/><path class="ynexqfe3j"/><path class="e7kqm1vhh"/></g>`,
		"fallback": "biskit:target-2",
	});
}

export default Component;
