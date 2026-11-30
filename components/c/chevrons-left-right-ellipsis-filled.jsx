import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/x/x9ahn40kq.css';
import '../../css/j/jzbi-xbqf.css';
import '../../css/c/cfmgbnb5h.css';
import '../../css/e/ecyjv4xox.css';
import '../../css/k/kr-k332mg.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGEUJUkz0U" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="x9ahn40kq"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jzbi-xbqf"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="cfmgbnb5h"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ecyjv4xox"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="kr-k332mg"/></g></mask><rect mask="url(#SVGEUJUkz0U)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:chevrons-left-right-ellipsis-filled",
	});
}

export default Component;
