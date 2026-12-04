import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.gwucop8oj {
  fill: currentColor;
  d: path("M8.546 9.266L19.286 20H6.268L4.35 9.456q-.656.04-1.118-.387t-.463-1.05q0-.595.428-1.019q.427-.423 1.028-.423q.6 0 1.024.424q.424.423.424 1.018q0 .3-.11.558t-.31.44q.455.239.918.394q.464.154.979.154q.362 0 .72-.08q.359-.08.676-.22M19.833 21.26L2.74 4.167l.713-.713l17.092 17.092zm-1.231-6.02l-7.798-7.805q.056-.1.118-.176t.113-.185l.317-.573q-.36-.179-.577-.523t-.217-.76q0-.597.423-1.022q.424-.426 1.019-.426t1.018.425t.424 1.022q0 .417-.217.761t-.577.523l.318.573q.62 1.085 1.635 1.789t2.249.704q.515 0 .979-.152t.917-.39q-.2-.183-.31-.447q-.109-.263-.109-.558q0-.595.424-1.018t1.024-.424t1.028.424t.428 1.018q0 .623-.463 1.05t-1.099.387z");
}
</style><path class="gwucop8oj"/>`,
		"fallback": "material-symbols-light:chess-queen-off-sharp",
	});
}

export default Component;
