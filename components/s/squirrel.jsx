import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oppfwroeu.css';
import '../../css/t/tmk0jig2n.css';
import '../../css/b/b7r5ksb3r.css';
import '../../css/t/tkkfb6bin.css';
import '../../css/j/j5kornb6t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oppfwroeu wm-k"/><path class="tmk0jig2n wm-k"/><path class="b7r5ksb3r wm-k"/><path class="tkkfb6bin wm-a"/><path class="j5kornb6t wm-a"/>`,
		"fallback": "withicons-bauhaus:squirrel",
	});
}

export default Component;
