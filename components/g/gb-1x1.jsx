import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v72wjjzip.css';
import '../../css/c/cejvq0oia.css';
import '../../css/r/ry1ugic4a.css';
import '../../css/x/xp8xw5ayc.css';
import '../../css/h/hreqvooko.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v72wjjzip"/><path class="cejvq0oia"/><path class="ry1ugic4a"/><path class="xp8xw5ayc"/><path class="hreqvooko"/>`,
		"fallback": "flag:gb-1x1",
	});
}

export default Component;
