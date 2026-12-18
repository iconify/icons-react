import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rf7gtyasi.css';
import '../../css/b/b8_4pjvbn.css';
import '../../css/d/duxjtru5f.css';
import '../../css/i/iribqlbjx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="rf7gtyasi"/><path class="b8_4pjvbn"/><path class="duxjtru5f"/><path class="iribqlbjx"/></g>`,
		"fallback": "kubai-line:mail-warning",
	});
}

export default Component;
