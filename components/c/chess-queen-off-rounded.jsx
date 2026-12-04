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
		"content": `<style>.bhtx7ab_s {
  fill: currentColor;
  d: path("M8.546 9.266L19.286 20H7.617q-.584 0-1.037-.365t-.554-.952L4.35 9.456q-.656.04-1.118-.387t-.463-1.05q0-.595.428-1.019q.427-.423 1.028-.423q.6 0 1.024.423q.424.424.424 1.02q0 .3-.11.557t-.31.44q.455.239.918.393q.464.155.979.155q.362 0 .72-.08q.359-.08.676-.22m10.056 5.973l-7.798-7.803q.056-.1.118-.177t.113-.185l.317-.573q-.36-.179-.577-.523t-.217-.76q0-.597.423-1.022q.424-.426 1.019-.426t1.018.425t.424 1.022q0 .417-.217.761t-.577.523l.318.573q.62 1.085 1.635 1.789t2.249.704q.515 0 .979-.152t.917-.39q-.2-.183-.31-.447q-.109-.263-.109-.558q0-.595.424-1.018t1.024-.424t1.028.424t.428 1.018q0 .623-.463 1.05t-1.099.387zm1.59 5.662q-.165.166-.356.166q-.192 0-.357-.166L3.094 4.521q-.146-.146-.156-.347t.156-.366t.357-.166t.357.166l16.384 16.384q.146.146.156.344t-.156.364");
}
</style><path class="bhtx7ab_s"/>`,
		"fallback": "material-symbols-light:chess-queen-off-rounded",
	});
}

export default Component;
