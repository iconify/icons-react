import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cs8_o4jlt.css';
import '../../css/z/zfsa18tkk.css';
import '../../css/z/zzn09-b2c.css';
import '../../css/e/ex-szfm7q.css';
import '../../css/x/x7b9rrbez.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cs8_o4jlt wm-k"/><path class="wm-k zfsa18tkk"/><path class="wm-k zzn09-b2c"/><path class="ex-szfm7q wm-a"/><path class="wm-k x7b9rrbez"/>`,
		"fallback": "withicons-bauhaus:dhak",
	});
}

export default Component;
