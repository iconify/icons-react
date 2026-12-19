import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/g/gftl0oc6a.css';
import '../../css/z/z27253b1x.css';
import '../../css/a/aodvjxrix.css';
import '../../css/l/lgyoct2gf.css';
import '../../css/n/nlzo95bui.css';
import '../../css/z/zh651ccsh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="gftl0oc6a"/><path class="z27253b1x"/><path class="aodvjxrix"/><path class="lgyoct2gf"/></g><path class="nlzo95bui"/><path class="zh651ccsh"/></g>`,
		"fallback": "fmicon:link-2-2-duotone",
	});
}

export default Component;
