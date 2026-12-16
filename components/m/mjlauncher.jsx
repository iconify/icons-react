import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.omkb8wbwf {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M36.424 15.472v11.406h-.868v1.103h-4.414v-1.103H29.88v-4.337h-3.968v4.337h.814v2.969h1.446v.973h2.97v1.55h4.414v-1.524h2.891v-1.078h1.472v-2.89h1.261V15.472zm-25.933 1.367v-1.235H6.622v16.924h4.31v-8.462h2.435v1.209h2.121v-1.209h2.435v8.462h4.31V15.604h-3.758v1.235h-1.236v1.235h-1.751v1.839h-2.121v-1.839h-1.641v-1.235z");
}

.x_obxybfz {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M22.232 18.8c.066-.018.122-.037.188-.056c5.277-1.593 10.226-2.455 14.003-2.587M6.626 26.215c-1.594 1.35-2.362 2.615-2.062 3.627c.215.713.937 1.228 2.062 1.556c1.087.328 2.55.478 4.302.46c2.006-.029 4.377-.282 6.993-.76a62 62 0 0 0 4.311-.928a75 75 0 0 0 3.346-.918c.385-.113.769-.235 1.144-.356a66 66 0 0 0 4.424-1.566a57 57 0 0 0 5.277-2.371c1.95-1.012 3.571-2.044 4.762-3.028c1.715-1.415 2.568-2.737 2.25-3.786c-.226-.75-1.013-1.285-2.25-1.603");
}
</style><path class="x_obxybfz"/><path class="omkb8wbwf"/>`,
		"fallback": "arcticons:mjlauncher",
	});
}

export default Component;
