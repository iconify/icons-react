import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rnq21wdnx.css';
import '../../css/s/s45munbmj.css';
import '../../css/h/h63jqk32m.css';
import '../../css/f/ftkcqcc7w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="rnq21wdnx"/><path class="s45munbmj"/><path class="h63jqk32m"/><path class="ftkcqcc7w"/></g>`,
		"fallback": "lucide-extended:nut-duotone",
	});
}

export default Component;
