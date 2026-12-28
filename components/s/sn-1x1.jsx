import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/aothddr2q.css';
import '../../css/i/ioh0ijvng.css';
import '../../css/h/hj-ppubbn.css';
import '../../css/m/m5tu6e7vq.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="aothddr2q"/><path class="ioh0ijvng"/><path class="hj-ppubbn"/><path class="m5tu6e7vq"/>`,
		"fallback": "flag:sn-1x1",
	});
}

export default Component;
