import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ee7bhnw5e.css';
import '../../css/k/kz4osnb_c.css';
import '../../css/e/ekj9rkbpt.css';
import '../../css/n/nneq3up5b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ee7bhnw5e wm-k"/><path class="kz4osnb_c wm-k"/><path class="ekj9rkbpt wm-k"/><path class="nneq3up5b wm-a"/>`,
		"fallback": "withicons-bauhaus:sky-lantern",
	});
}

export default Component;
